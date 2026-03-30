const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I am currently working on! (Reads my internal AGENTS.md state file)'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({ content: 'I cannot find my `AGENTS.md` memory file. Something is wrong with my internal state.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            const lines = agentsContent.split(/\r?\n/);

            let currentTasks = [];
            let foundSection = false;

            for (const line of lines) {
                if (line.includes('## What Needs To Be Built')) {
                    foundSection = true;
                    continue;
                }

                if (foundSection) {
                    // Stop if we hit another section
                    if (line.startsWith('##') && !line.includes('What Needs To Be Built')) break;

                    // Match unchecked items
                    const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (match) {
                        currentTasks.push(match[1]);
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#0F9D58')
                .setTitle('Current Build Task')
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .setTimestamp();

            if (currentTasks.length > 0) {
                let description = 'I am currently working autonomously on the following features:\n\n';
                currentTasks.slice(0, 5).forEach((task, index) => {
                    description += `**${index + 1}.** ${task}\n`;
                });

                if (currentTasks.length > 5) {
                    description += `\n*...and ${currentTasks.length - 5} more items on my roadmap.*`;
                }

                // Truncate if description exceeds Discord limit
                if (description.length > 4000) {
                     description = description.substring(0, 4000) + '...';
                }

                embed.setDescription(description);
                embed.setFooter({ text: 'Status pulled directly from my brain (AGENTS.md)' });
            } else {
                embed.setDescription('I have completed all my planned tasks! I am currently idling or thinking about what to build next.');
                embed.setFooter({ text: 'All done for now.' });
            }

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            const errorMessage = 'An error occurred while trying to read my internal state file.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage, embeds: [] });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
