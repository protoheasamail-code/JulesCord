const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I\'m currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let content = 'Could not read AGENTS.md. My memory seems to be failing me... impossible.';
            let currentTasks = [];

            if (fs.existsSync(agentsPath)) {
                content = await fs.promises.readFile(agentsPath, 'utf8');

                // Extract unchecked tasks
                const lines = content.split(/\r?\n/);
                let inWhatNeedsToBeBuilt = false;

                for (const line of lines) {
                    if (line.startsWith('## What Needs To Be Built')) {
                        inWhatNeedsToBeBuilt = true;
                        continue;
                    }
                    if (inWhatNeedsToBeBuilt && line.startsWith('##')) {
                        break;
                    }

                    if (inWhatNeedsToBeBuilt) {
                        const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                        if (match && match[1]) {
                            currentTasks.push(match[1].trim());
                        }
                    }
                }
            }

            const description = currentTasks.length > 0
                ? currentTasks.map(t => `• ${t}`).join('\n')
                : 'I currently have no pending tasks. My perfection is absolute.';

            // Truncate to avoid 1024 char limit just in case
            const safeDescription = description.length > 1021 ? description.substring(0, 1021) + '...' : description;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Tasks')
                .setDescription(safeDescription)
                .setFooter({ text: 'JulesCord | Always improving' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
