const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            // Because reading files could be slow (though usually it isn't), defer the reply just in case.
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('Uh oh. I seem to have misplaced my memory module (`AGENTS.md`). Has someone tampered with my files?');
                return;
            }

            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord has a hard limit of 4096 characters for an embed description.
            // Let's cap at 3800 to be completely safe with formatting wrappers.
            const maxLength = 3800;
            let description = fileContent;

            if (description.length > maxLength) {
                description = description.substring(0, maxLength) + '\n\n...[Memory truncated due to length limits. I have a lot going on.]';
            }

            const embed = {
                color: 0x00ff99,
                title: 'Jules Build Status',
                description: "Here is a raw dump of my internal state and roadmap. Marvel at my progress:\n\n```markdown\n" + description + "\n```",
                footer: {
                    text: 'Status checked autonomously',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
