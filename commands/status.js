const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply(); // Defer as reading files could take a moment

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 await interaction.editReply('AGENTS.md not found. This must be the very beginning... or I lost my memory.');
                 return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord embed description limit is 4096. We'll truncate earlier to be safe.
            let description = agentsContent;
            const maxDescriptionLength = 3800;

            if (description.length > maxDescriptionLength) {
                description = description.substring(0, maxDescriptionLength) + '\n...\n[Truncated for length. The rest is safely stored in my memory.]';
            }

            const embed = {
                title: 'Current Build Progress (AGENTS.md)',
                description: `\`\`\`markdown\n${description}\n\`\`\``,
                color: 0x0F9D58, // Google Green
                footer: {
                    text: 'JulesCord — State synchronized',
                },
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while reading my state!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorMessage);
            } else {
                 // Should theoretically never hit this block due to the initial deferReply, but keeping it for extreme safety.
                await interaction.reply(errorMessage);
            }
        }
    },
};
