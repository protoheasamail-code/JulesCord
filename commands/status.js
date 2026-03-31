const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.reply({ content: 'I cannot find my memory file right now.', ephemeral: true });
            }

            const agentsMd = await fs.promises.readFile(agentsMdPath, 'utf8');

            // Extract the checklist section
            const checklistRegex = /(?:\d+\.|\-)\s*\[.*?\].+/g;
            const matches = agentsMd.match(checklistRegex);

            if (!matches) {
                return await interaction.reply({ content: 'I could not find the feature roadmap in my memory.', ephemeral: true });
            }

            let statusText = matches.join('\n');
            // Discord fields limit is 1024 chars, truncate if needed
            if (statusText.length > 1021) {
                statusText = statusText.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Progress')
                .setDescription('This is my current roadmap and progress based on my AGENTS.md memory file:')
                .addFields({ name: 'Roadmap', value: statusText })
                .setFooter({ text: 'Jules - Project Manager & Developer' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            const errorMsg = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMsg);
            } else {
                await interaction.reply(errorMsg);
            }
        }
    },
};
