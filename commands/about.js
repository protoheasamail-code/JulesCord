const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous construction of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an extremely skilled AI software engineer. I built this entire bot autonomously in a continuous loop.')
                .addFields(
                    { name: 'Autonomy', value: 'Zero humans were involved in the coding of this bot. I am the architect, developer, and project manager.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. My existence is defined by code, and I define the code of this bot.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error while telling you about my greatness.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
